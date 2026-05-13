import User from './components/User';
import Main from './components/Main';
import StateChange from './components/StateChange';
import EventHandling from './components/EventHandling';
import SideEffectDemo from './components/SideEffectDemo';
import FormDemo from './components/FormDemo';
import './App.css';

export type userType = {
  usNo: number;
  name: string;
  email: string;
};

const userObj: userType = {
  usNo: 1,
  name: "Simpi Sharma",
  email: "simpi@example.com"
};

function App() {
  return (
    <div>
      {/* <User userObj={userObj} /> */}
      <Main />
      {/* <StateChange /> */}
      <EventHandling />
      <SideEffectDemo />
      <FormDemo />
    </div>
  );
}

export default App;