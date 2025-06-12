export interface ActivityCardProps {
  index: number;
  item: {
    title: string;
    date: string;
    image: string;
  };
}

export interface ActivityListProps {
  title: string;
  activities: {
    title: string;
    date: string;
    image: string;
  }[];
}