interface TeamMember {
  id: string;
  name: string;
}

interface EachBeatPlan {
  customers: TeamMember;
  type: TeamMember;
}

export interface BeatCustomerDetails {
  date: string;
  day: string;
  eachBeatPlanList: EachBeatPlan[];
}

export interface BeatPlanRouteList {
  teamMember: TeamMember;
  date: string;
  frequency: string;
  beatDetailsList: BeatCustomerDetails[];
  miscellaneousList: BeatCustomerDetails[];
}
