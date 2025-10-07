import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"
import Header from "./Header"
import styled from "styled-components"

const StyledAppLayout = styled.div`
    display: grid;
    grid-template-columns: 26rem 1fr;
    grid-template-rows: auto 1fr;
    height: 100vh;
`

const Main = styled.main`
    padding: 2rem;
    background-color: var(--color-grey-50);
    min-height: calc(100vh - 60px); /* Adjust based on header height */
    overflow: scroll
`   

const Container = styled.div`
    max-width: 190rem;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 3.2rem;
`

function AppLayout() {
    return (
        <Container>
            <StyledAppLayout>
                <Header />
                <Sidebar />
                <Main>
                    <Outlet />
                </Main>
            </StyledAppLayout>
        </Container>
    )
}

export default AppLayout
