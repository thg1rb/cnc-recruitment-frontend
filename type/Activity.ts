export interface ActivityCardProps {
  index: number;
  activity: {
    title: string;
    desc: string;
    date: string;
    image: string;
  };
}

export interface ActivityListProps {
  title: string;
  activityKey: string;
  activities: {
    title: string;
    desc: string;
    date: string;
    image: string;
  }[];
}