import AuthorCard from "./components/Authorcards.jsx";
import AuthorsList from "./components/AuthorsList.jsx";
import Header from "./components/Header.jsx";
import { AuthorContextProvider } from "./context/AuthorContext.jsx";
import "./css/AuthorManager.css";


export default function AuthorManager() {
    return (
        <AuthorContextProvider>
            <div className="author-manager">
                <Header />

                <div style={{ display: "flex", gap: "40px", alignItems: "flex-start" }}>
                    <AuthorsList />
                    <AuthorCard />
                </div>
            </div>
        </AuthorContextProvider>
    );
}
