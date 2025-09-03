export interface iSimcard {
  uuid: string;
  iccid: string;
  active: boolean;
  activation_date: string;
  deactivation_date: string;
  pin1: number;
  pin2: number;
  puk1: number;
  puk2: number;
}
