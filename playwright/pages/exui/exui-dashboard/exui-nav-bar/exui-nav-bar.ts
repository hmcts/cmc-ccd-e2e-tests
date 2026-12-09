import BasePage from '../../../../base/base-page';
import { AllMethodsStep } from '../../../../decorators/test-steps';
import { links } from './exui-nav-bar-content';

@AllMethodsStep()
export default class ExuiNavBar extends BasePage {
  async verifyContent(): Promise<void> {
    throw new Error('Method not implemented.');
  }

  async clickSignOut() {
    // ExUI's header markup varies (the Sign out <a> has no href, and some layouts drop the
    // hmcts-header class), so find it by its text
    await super.clickByText(links.signOut.title, { exact: true });
    await super.expectDomain('idam-web-public');
  }
}
