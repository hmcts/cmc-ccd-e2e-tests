import { test } from '../playwright-fixtures/index';
import config from '../config/config';
import Environment from '../enums/environment';

test.describe('Full reject', async () => {
  test('Claimant creates claim, then defendant rejects and caseworker verifies defendant reject event', async ({ IdamSteps, CreateClaimSteps, ApiCaseDataSteps, OcmcDashboardSteps, DefendantResponseSteps, ExuiDashboardSteps }) => {
    await IdamSteps.ClaimantLogin();
    await CreateClaimSteps.CreateDraftClaim();
    await CreateClaimSteps.CheckAndSubmit();
    await CreateClaimSteps.GetClaimReference();
    await ApiCaseDataSteps.delay(3000);
    await ApiCaseDataSteps.FetchClaimStoreCaseDataWithLetterId();
    await ApiCaseDataSteps.FetchClaimSecurityPin();
    if (config.environment === Environment.PREVIEW) {
      // A PR preview has its own claim store, which AAT CUI cannot see, so link the defendant through the API.
      await ApiCaseDataSteps.LinkDefendantToClaim();
      await IdamSteps.DefendantLogin();
    } else {
      await DefendantResponseSteps.CuiLinkClaim();
    }
    await OcmcDashboardSteps.GoToDefendantClaimDetails();
    await DefendantResponseSteps.GoToResponseDashboard();
    await DefendantResponseSteps.ConfirmYourDetails();
    await DefendantResponseSteps.DecideIfYouNeedMoreTime();
    await DefendantResponseSteps.ChooseResponse();
    await DefendantResponseSteps.WhyYouDisagree();
    await DefendantResponseSteps.FreeMediation();
    await DefendantResponseSteps.HearingDetails();
    await DefendantResponseSteps.CheckAndSubmit();
    await IdamSteps.CaseworkerLogin();
    await ApiCaseDataSteps.FetchCCDCaseData();
    await ExuiDashboardSteps.GoToCaseDetails();
    await ExuiDashboardSteps.VerifyDefendantFullReject();
  });
});
