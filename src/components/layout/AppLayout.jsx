import { Outlet, useNavigation, useLocation } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Loading } from "./Loading";

const AppLayout = () => {
  const navigation = useNavigation();
  const location = useLocation();
  const hideChrome = location.pathname.startsWith("/signup") || location.pathname.startsWith("/signin");
  console.log(navigation);

  if (navigation.state === "loading") return <Loading />;

  return (
    <>
      {!hideChrome && <Header />}
      <Outlet />
      {!hideChrome && <Footer />}
    </>
  );
};

export default AppLayout;
