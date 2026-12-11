import UserFinder from './components/UserFinder';
import UsersContext from './components/users-context'; // provjeri tačnu putanju do fajla

const DUMMY_USERS = [
  { id: 'u1', name: 'Max' },
  { id: 'u2', name: 'Manuel' },
  { id: 'u3', name: 'Julie' },
];

function App() {
  const usersContext = {
    users: DUMMY_USERS,
  };

  return (
    <UsersContext.Provider value={usersContext}>
      <div>
        <UserFinder />
      </div>
    </UsersContext.Provider>
  );
}

export default App;