const Dashboard = () => import('@modules/dashboard/views/Dashboard.vue')
const Jira = () => import('@modules/jira/views/Jira.vue')

const routes = [
  {
    path: "/dashboard",
    name: "dashboard",
    component: Dashboard,
    meta: {
      title: "Dashboard"
    }
  },
  {
    path: "/jira",
    name: "jira",
    component: Jira,
    meta: {
      title: "Jira"
    }
  }
]

export default routes
