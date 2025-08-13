// import styled from 'styled-components'
// // import bg from './img/boruto.jpg'
// import { MainLayout } from './styles/Layouts';
// import Orb from './Components/Orb/Orb';
// import Navigation from './Components/Navigation/Navigation';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faChartLine, faCreditCard, faTag } from '@fortawesome/free-solid-svg-icons';
// import { useMemo, useState } from 'react';


//  <FontAwesomeIcon icon={faChartLine} /> // Use the correct icon 

// function App() {
//   const [active, setActive] = useState(1)
//   const orbMemo=useMemo(()=>{
//     return <Orb></Orb>
//   },[])

//   return (
//     <AppStyled className="APP"  >
//       {orbMemo}
//       <MainLayout>
//         <Navigation active={active} setActive={setActive}></Navigation>
//         <main></main>
//       </MainLayout>
//     </AppStyled>
//   );
// }
// const AppStyled = styled.div`
  
//   height: 100vh;
//   // background-image:url($(props=>props.bg));
//   background-color: pink;
//   position: relative;
//   main {
//     flex: 1;
//     background-color: rgba(252, 246, 249, 0.78);
//     border: 3px solid #ffffff;
//     backdrop-filter: blur(4.5px);
//     border-radius: 32px;
//     overflow: auto;
//     overflow-x: hidden;
//     &::-webkit-scrollbar {
//       width: 0;
//     }
//   }
// `

// export default App;
// import LoginForm from './login/login'
import styled from 'styled-components'
import { MainLayout } from './styles/Layouts'
import Orb from './Components/Orb/Orb'
import Navigation from './Components/Navigation/Navigation'
import { useEffect, useMemo, useState } from 'react'
import Dashboard from './Components/Dashboard/Dashboard'
import Income from './Components/Incomes/Income'
import Expenses from './Components/Expenses/Expenses'
import { useGlobalContext } from './context/globalContext'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import SignUp from './Components/pages/SignUp'
import Login from './Components/pages/Login'

function App() {
  const [active, setActive] = useState(1)
   const [isAuthenticated, setIsAuthenticated] = useState(false)

   useEffect(() => {
     // Check token existence or verify auth status on mount
     const token = localStorage.getItem('token')
     console.log('tokennndfdaf',token)
     setIsAuthenticated(!!token)
   }, [])

  const global=useGlobalContext()
  console.log(global)

  const displayData=()=>{
    switch (active) {
      case 1:
        return <Dashboard></Dashboard>
        break;
      case 2:
        return <Dashboard></Dashboard>
        break;
      case 3:
        console.log("income")
        return <Income></Income>
        break;
      case 4:
        return <Expenses></Expenses>
        break;
      default:
        return <Dashboard></Dashboard>
        break;
    }
  }

  const orbMemo = useMemo(() => {
    return <Orb></Orb>
  }, [])

    return (
      <BrowserRouter>
        {isAuthenticated ? (
          <AppStyled className="APP">
            {orbMemo}
            <MainLayout>
              <Container>
                <Navigation active={active} setActive={setActive} />
                <MainContent>
                  <main>{displayData()}</main>
                </MainContent>
              </Container>
            </MainLayout>
          </AppStyled>
        ) : (
          <Routes>
            <Route path="/" element={<SignUp />} />
            <Route path="/signin" element={<Login />} />
          </Routes>
        )}
      </BrowserRouter>
    )
}

const AppStyled = styled.div`
  display: flex;
  height: 100vh;
  background-color: #FDCEDF;
  position: relative;
`

const Container = styled.div`
  display: flex;
  flex: 1;
`

const MainContent = styled.div`
  display: flex;
  flex-grow: 1; /* This makes it take up remaining space */
  flex-direction: column;
  margin-left: 20px; /* Adjust this value to control the gap */
  main {
    flex: 1;
    background-color: rgba(252, 246, 249, 0.78);
    border: 3px solid #ffffff;
    backdrop-filter: blur(4.5px);
    border-radius: 32px;
    overflow: auto;
    overflow-x: hidden;
    &::-webkit-scrollbar {
      width: 0;
    }
  }
`

export default App

