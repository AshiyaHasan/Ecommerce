const React = require('react');

function Link({ to, children }) {
  return React.createElement('a', { href: to }, children);
}

function NavLink(props) {
  return Link(props);
}

function MemoryRouter({ children }) {
  return React.createElement(React.Fragment, null, children);
}

function Routes({ children }) {
  return React.createElement(React.Fragment, null, children);
}

function Route({ element }) {
  return element || null;
}

function useParams() {
  return { id: '1' };
}

function useNavigate() {
  return () => {};
}

module.exports = {
  Link,
  NavLink,
  MemoryRouter,
  Routes,
  Route,
  useParams,
  useNavigate,
};
