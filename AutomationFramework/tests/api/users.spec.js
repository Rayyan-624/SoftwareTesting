import { test, expect } from '../../fixtures/testSetup.js';
import { registerAPIHooks } from '../../fixtures/hooks.js';
import { logger } from '../../utilities/logger.js';
import { validateSchema } from '../../utilities/schemaValidator.js';
import apiData from '../../testdata/apiData.json';
import userSchema from '../../testdata/userSchema.json';

registerAPIHooks(test);

const unique = Date.now();
const user = {
  ...apiData.user,
  username: `rayyan${unique}`,
  email: `rayyan${unique}@test.com`,
};
let token;

function verifyCommon(result, expected) {
  logger.info(`${result.response.url()} -> ${result.response.status()} in ${result.time} ms`);
  expect(result.response.status()).toBe(expected.status);
  expect(result.body.message).toBe(expected.message);
  expect(result.response.headers()['content-type']).toContain(apiData.contentType);
  expect(result.time).toBeLessThan(apiData.maxResponseTime);
}

function verifySchema(body) {
  const result = validateSchema(userSchema, body);
  expect(result.valid, result.errors).toBe(true);
}

test.describe.serial('User API', () => {
  test('TC_API_01 POST register new user', async ({ api }) => {
    const result = await api.register(user);
    verifyCommon(result, apiData.expected.register);
    verifySchema(result.body);
    expect(result.body.data.username).toBe(user.username);
    expect(result.body.data.email).toBe(user.email);
  });

  test('TC_API_02 POST login with registered user', async ({ api }) => {
    const result = await api.login(user.username, user.password);
    verifyCommon(result, apiData.expected.login);
    expect(result.body.data.user.username).toBe(user.username);
    expect(result.body.data.accessToken).toBeTruthy();
    token = result.body.data.accessToken;
  });

  test('TC_API_03 GET current user with access token', async ({ api }) => {
    const result = await api.getCurrentUser(token);
    verifyCommon(result, apiData.expected.currentUser);
    verifySchema(result.body);
    expect(result.body.data.username).toBe(user.username);
    expect(result.body.data.fullname).toBe(user.fullname);
  });

  test('TC_API_04 PATCH update account details', async ({ api }) => {
    const payload = { ...apiData.updatePayload, email: `updated${unique}@test.com` };
    const result = await api.updateAccount(token, payload);
    verifyCommon(result, apiData.expected.updateAccount);
    verifySchema(result.body);
    expect(result.body.data.fullname).toBe(payload.fullname);
    expect(result.body.data.email).toBe(payload.email);
  });

  test('TC_API_05 PUT replace account details', async ({ api }) => {
    const payload = { ...apiData.replacePayload, email: `replaced${unique}@test.com`, username: user.username };
    const result = await api.replaceAccount(token, payload);
    verifyCommon(result, apiData.expected.replaceAccount);
    verifySchema(result.body);
    expect(result.body.data.fullname).toBe(payload.fullname);
    expect(result.body.data.email).toBe(payload.email);
  });

  test('TC_API_06 DELETE account and verify user is removed', async ({ api }) => {
    const result = await api.deleteAccount(token);
    verifyCommon(result, apiData.expected.deleteAccount);
    const check = await api.getUserByUsername(user.username);
    expect(check.response.status()).toBe(200);
    expect(check.body.data).toBeNull();
  });
});

test('TC_API_07 POST login with invalid credentials', async ({ api }) => {
  const result = await api.login(apiData.invalidLogin.username, apiData.invalidLogin.password);
  verifyCommon(result, apiData.expected.invalidLogin);
  expect(result.body.success).toBe(false);
});
