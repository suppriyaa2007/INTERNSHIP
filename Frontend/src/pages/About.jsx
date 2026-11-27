import Count from '../components/Count';
import Parent from '../components/parent';
import { StudentContext } from '../StudentContext';

function About() {
  return (
    <div>
      <StudentContext.Provider value="Supriya">
        <Parent />
      </StudentContext.Provider>
      <Count />
    </div>
  );
}

export default About;