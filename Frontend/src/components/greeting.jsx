import { useContext } from 'react';
import { StudentContext } from '../StudentContext';

function Greeting() {
  const studentName = useContext(StudentContext);

  return (
    <div>Greetings {studentName}</div>
  );
}

export default Greeting;
