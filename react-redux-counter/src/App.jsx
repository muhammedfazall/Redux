import Counter from "./Counter";
import store from "./reduxtoolkit/store";
import { Provider } from "react-redux";


function App() {

  return (
    <>
    <Provider store={store}>
    <Counter/>
    </Provider>
    </>
  );
}

export default App
