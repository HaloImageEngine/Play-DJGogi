/** Dev: proxied via `proxy.conf.json` (`/gogi-api` → api.getgogi.com) to avoid CORS (API allows localhost:4200 only). */
const apiBaseUrl = '/gogi-api/api/';

export const environment = {
  production: false,
  debugLogging: true,
  version: '26.08.10.03.T',
  cardRefreshIntervalSeconds: 30,
  apiBaseUrl,
  rapidCmsVerifyAliasApiUrl: `${apiBaseUrl}RapidCMS/login/verify-alias`,
  rapidCmsCreateUserApiUrl: `${apiBaseUrl}RapidCMS/login/create`,
  cmsDemoGetUsersApiUrl: `${apiBaseUrl}CMSDemo/User/Get_Users`,
  bingoPrintedCardsApiBaseUrl: `${apiBaseUrl}Bingo/Bingo/Get_Printed_Cards`,
  bingoPrintedCardsByCardIdApiBaseUrl: `${apiBaseUrl}Bingo/Bingo/Get_Printed_Cards_byCardID`,
  bingoSongsApiUrl: `${apiBaseUrl}Bingo/Bingo/Get_All_Songs`,
  bingoInsertDjRequestApiUrl: `${apiBaseUrl}Bingo/DJRequest/Insert_DJRequest`,
  bingoGetDjRequestApiUrl: `${apiBaseUrl}Bingo/DJRequest/Get_DJRequest`,

  // Tip Your DJ (/tipyourdj)
  tipYourDjId: 1038,
  tipYourDjEventCode: 'BNG',
  tipYourDjVenmoUrl:
    'https://www.paypal.com/qrcodes/venmocs/464fde6c-4d1d-47ab-b741-1f0eb3a9758f?created=1785265637.663262&printed=1',
  tipYourDjZelleUrl:
    'https://enroll.zellepay.com/qr-codes?data=ewogICJuYW1lIiA6ICI3IFNXSVJMUzJHTyBMTEMiLAogICJ0b2tlbiIgOiAiNDY5ODk3MjQ0NCIsCiAgImFjdGlvbiIgOiAicGF5bWVudCIKfQ==',

  bingoDropDownCallListByUserApiUrl: `${apiBaseUrl}Bingo/CallList/Get_DropDown_CallList_ByUserID`,
  bingoExistingCardsByUserApiUrl: `${apiBaseUrl}Bingo/CallList/Get_Existing_Cards_byUserID`,
  bingoExistingCardsByPidApiUrl: `${apiBaseUrl}Bingo/CallList/Get_Existing_Cards_ByPID`,
  bingoCheckCalledNumberApiUrl: `${apiBaseUrl}Bingo/CallList/Check_Called_Number`,
  bingoLatestGamesByUserApiUrl: `${apiBaseUrl}Bingo/Game/Get_Latest_Games_by_UserID`,
  bingoMaxGameIdApiUrl: `${apiBaseUrl}Bingo/CallList/Get_Max_Game_ID`,
  packetIdDetailsByPidtx5ApiUrl: `${apiBaseUrl}Packet/Get_PacketID_Details_By_PIDTX5`,
  packetIdDetailsByPidtx3ApiUrl: `${apiBaseUrl}Packet/Get_PacketID_Details_By_PIDTX3`
};
