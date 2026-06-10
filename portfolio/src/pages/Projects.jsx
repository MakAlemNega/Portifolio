import { Outlet } from "react-router";
import ProjectList from "../components/ProjectList";
export default function Projects() {
  return (
    <div>
      <>
        <ProjectList />
      </>
      <Outlet />
    </div>
  );
}
