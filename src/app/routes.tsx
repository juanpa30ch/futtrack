import { createBrowserRouter } from "react-router";
import { HomeScreen } from "./screens/HomeScreen";
import { RegisterTrainingScreen } from "./screens/RegisterTrainingScreen";
import { RunningTimeScreen } from "./screens/RunningTimeScreen";
import { ProgressScreen } from "./screens/ProgressScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeScreen,
  },
  {
    path: "/register-training",
    Component: RegisterTrainingScreen,
  },
  {
    path: "/running-time",
    Component: RunningTimeScreen,
  },
  {
    path: "/progress",
    Component: ProgressScreen,
  },
]);
