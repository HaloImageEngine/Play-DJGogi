const apiBaseUrl = 'https://api.getgogi.com/api/';

export const environment = {
  production: true,
  debugLogging: false,
  version: '26.07.01.03.P',
  cardRefreshIntervalSeconds: 15,
  apiBaseUrl,
  rapidCmsVerifyAliasApiUrl: `${apiBaseUrl}RapidCMS/login/verify-alias`,
  rapidCmsCreateUserApiUrl: `${apiBaseUrl}RapidCMS/login/create`,
  bingoPrintedCardsApiBaseUrl: `${apiBaseUrl}Bingo/Bingo/Get_Printed_Cards`,
  bingoPrintedCardsByCardIdApiBaseUrl: `${apiBaseUrl}Bingo/Bingo/Get_Printed_Cards_byCardID`,
  bingoSongsApiUrl: `${apiBaseUrl}Bingo/Bingo/Get_All_Songs`,
  bingoInsertDjRequestApiUrl: `${apiBaseUrl}Bingo/DJRequest/Insert_DJRequest`,
  bingoGetDjRequestApiUrl: `${apiBaseUrl}Bingo/DJRequest/Get_DJRequest`,
  tipYourDjId: 1038,
  tipYourDjEventCode: 'BNG',
  bingoDropDownCallListByUserApiUrl: `${apiBaseUrl}Bingo/CallList/Get_DropDown_CallList_ByUserID`,
  bingoExistingCardsByUserApiUrl: `${apiBaseUrl}Bingo/CallList/Get_Existing_Cards_byUserID`,
  bingoExistingCardsByPidApiUrl: `${apiBaseUrl}Bingo/CallList/Get_Existing_Cards_ByPID`,
  bingoCheckCalledNumberApiUrl: `${apiBaseUrl}Bingo/CallList/Check_Called_Number`,
  bingoLatestGamesByUserApiUrl: `${apiBaseUrl}Bingo/Game/Get_Latest_Games_by_UserID`,
  bingoMaxGameIdApiUrl: `${apiBaseUrl}Bingo/CallList/Get_Max_Game_ID`,
  packetIdDetailsByPidtx5ApiUrl: `${apiBaseUrl}Packet/Get_PacketID_Details_By_PIDTX5`,
  packetIdDetailsByPidtx3ApiUrl: `${apiBaseUrl}Packet/Get_PacketID_Details_By_PIDTX3`
};
