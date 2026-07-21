import {Route, Switch, Redirect} from 'react-router-dom'
import LoginForm from './components/LoginForm'
import JobItemDeatiledView from './components/JobItemDeatiledView'
import Jobs from './components/Jobs'
import NotFound from './components/NotFound'
import Home from './components/Home'
import ProtectRoute from './components/ProtectRoute'
import './App.css'

// These are the lists used in the application. You can move them to any component needed.
const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const App = () => (
  <>
    <Switch>
      <ProtectRoute exact path="/" component={Home} />
      <Route exact path="/login" component={LoginForm} />
      <ProtectRoute exact path="/jobs" component={Jobs} />
      <ProtectRoute exact path="/jobs/:id" component={JobItemDeatiledView} />
      <ProtectRoute exact path="/bad-path" component={NotFound} />
      <Redirect to="/bad-path" />
    </Switch>
  </>
)

export default App
