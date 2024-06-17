import Adviser from '@/components/adviserDetail';
import { advisers } from '@/data/advisers';

const adviser = advisers.find(adviser => adviser.key === "1");

export default function Member() {
    return (
        <div> 
            {adviser && ( // Ensure adviser is found before rendering
                <Adviser 
                    name={adviser.name} 
                    image={adviser.image} 
                    email={adviser.email} 
                    BS={adviser.BS} 
                    MS={adviser.MS} 
                    Phd={adviser.Phd}
                />
            )}
        </div>
    );
}
