export type RootStackParamList = {
  Login: undefined;
  Dashboard: undefined;
  Employee: {
    employee?: any;
    isEdit?: boolean;
    fromDashboard?: boolean;
  } | undefined;
};