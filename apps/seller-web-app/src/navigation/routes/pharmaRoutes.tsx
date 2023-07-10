import React from 'react';
import { BrowserRouter as Router, Route } from 'react-router-dom';

// import Home from './components/Home';
// import Login from './components/Login';
// import Dashboard from './components/Dashboard';
// import NotFound from './components/NotFound';

const App: React.FC = () => {
  const isAuthenticated = false; // Replace with your authentication logic

  const PrivateRoute: React.FC<{ component: React.ComponentType }> = ({
    component: Component,
    ...rest
  }) => (
    <Route
      {...rest}
      //   render={(props) =>
      //     isAuthenticated ? <Component {...props} /> : <Redirect to="/login" />
      //   }
    />
  );

  return (
    <Router>
      {/* <Switch>
        <Route exact path="/" component={Home} />
        <Route path="/login" component={Login} />
        <PrivateRoute path="/dashboard" component={Dashboard} />
        <Route component={NotFound} />
      </Switch> */}
    </Router>
  );
};

export default App;
