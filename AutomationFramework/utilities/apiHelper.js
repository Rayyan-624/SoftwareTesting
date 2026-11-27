import apiData from '../testdata/apiData.json';

class ApiHelper {
  constructor(request) {
    this.request = request;
    this.baseURL = apiData.baseURL;
  }

  authHeader(token) {
    return { Authorization: `Bearer ${token}` };
  }

  async send(method, endpoint, options = {}) {
    const start = Date.now();
    const response = await this.request.fetch(`${this.baseURL}${endpoint}`, { method, ...options });
    const time = Date.now() - start;
    const body = await response.json();
    return { response, body, time };
  }

  async register(user) {
    return this.send('POST', apiData.endpoints.register, { data: user });
  }

  async login(username, password) {
    return this.send('POST', apiData.endpoints.login, { data: { username, password } });
  }

  async getCurrentUser(token) {
    return this.send('GET', apiData.endpoints.currentUser, { headers: this.authHeader(token) });
  }

  async updateAccount(token, payload) {
    return this.send('PATCH', apiData.endpoints.updateAccount, { headers: this.authHeader(token), data: payload });
  }

  async replaceAccount(token, payload) {
    return this.send('PUT', apiData.endpoints.replaceAccount, { headers: this.authHeader(token), data: payload });
  }

  async deleteAccount(token) {
    return this.send('DELETE', apiData.endpoints.deleteAccount, { headers: this.authHeader(token) });
  }

  async getUserByUsername(username) {
    return this.send('GET', `${apiData.endpoints.userByUsername}${username}`);
  }
}

export default ApiHelper;
