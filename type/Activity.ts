import { Activity } from "./ActivityMore";

export interface ActivityCardProps {
  index: number;
  activity: Activity;
  setUpActivity : (value: Activity) => void; 
  togglePopup : () => void;
}

export interface ActivityListProps {
  title: string;
  activityKey: string;
  activities:  Activity[]
  setUpActivity : (value: Activity) => void; 
  togglePopup : () => void;
}