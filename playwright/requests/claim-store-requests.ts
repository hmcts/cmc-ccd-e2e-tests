import BaseRequest from '../base/base-request';
import urls from '../config/urls';
import { AllMethodsStep } from '../decorators/test-steps';
import RequestOptions from '../models/api/request-options';
import User from '../models/user';
import ServiceAuthProviderRequests from './service-auth-provider-requests';

@AllMethodsStep()
export default class ClaimStoreRequests extends ServiceAuthProviderRequests(BaseRequest) {
  async linkDefendantToClaim(claimReference: string, { email, password }: User) {
    console.log(`Linking defendant ${email} to claim ${claimReference}...`);
    const url = `${urls.claimStore}/testing-support/claims/${claimReference}/defendant`;
    const requestOptions: RequestOptions = {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ServiceAuthorization: await this.fetchS2sToken(),
      },
      body: { username: email, password },
    };
    await super.request(url, requestOptions);
    console.log(`Defendant linked to claim ${claimReference} successfully`);
  }
}
