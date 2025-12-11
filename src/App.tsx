import { useEffect } from 'react';
import './App.css';
import { useAppDispatch, useAppSelector } from './hooks/redux';
import { fetchUsers } from './store/reducers/ActionCreators';
import PostContainer from './components/PostContainer';

function App() {
  // const dispatch = useAppDispatch()
  // const {users, isLoading, error} = useAppSelector(state => state.userReducer)
  // console.log(users);
  // useEffect(() => {
  //   dispatch(fetchUsers())
  // }, [])
  return (
    <div className="App">
      {/* {isLoading && <h1>Идет загрзука...</h1>}
      {error && <h1>{error}</h1>}
      {JSON.stringify(users, null, 2)} */}
      <PostContainer/>
    </div>
  );
}

export default App;
