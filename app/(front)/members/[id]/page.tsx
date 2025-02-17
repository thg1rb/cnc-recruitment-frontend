import Adviser from '@/components/adviser-detail';
import { advisers } from '@/data/advisers';

const adviser = advisers.find(
  (adviser) => adviser.key === '1'
);

export default function Member() {
  return (
    <div>
      {adviser && ( // Ensure adviser is found before rendering
        <Adviser
          name={adviser.name}
          image={adviser.image}
          email={adviser.email}
          status={adviser.status}
          BS={adviser.BS}
          MS={adviser.MS}
          Phd={adviser.Phd}
          topic_1={adviser.topic_1}
          topic_2={adviser.topic_2}
        />
      )}
    </div>
  );
}
