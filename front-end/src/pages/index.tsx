
import { lazy } from "react";
import { useUserInfo } from "../store/auth.store"


const DefaultHome = lazy(() => import("../Components/NotFoundPage/NotFound"));


// Get component based on role (using "contains" logic)
export const getHomeComponent = (role) => {

    return DefaultHome
};
export default function LandingPage() {

    const userInfo = useUserInfo()
    const HomeComponent = getHomeComponent(userInfo.role);

    return <><HomeComponent></HomeComponent></>
}