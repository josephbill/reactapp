import './App.css'
import TeamCard from './components/TeamCard'
import Header from './components/Header'
import TeamList from './components/TeamList'
import Footer from './components/Footer'
import NewComponent from './components/NewComponent'
import AnotherComponent from './components/AnotherComponent'
import TeamForm from './components/TeamForm'
// to use local assets import them for a reference name 
import user1 from './assets/user1.png'
import user2 from './assets/user2.png'
import user3 from './assets/user3.png'
import CounterComponent from './components/CounterComponent'
import SimpleForm from './components/SimpleForm'
import { useState,useEffect } from 'react'
import { fetchMembers,createMember } from './data/mockApi'

const imageMap = {
  'Ada Lovelace' : user1,
  'Alan Turing' : user2,
  'Grace Hopper' : user3,
  'Linus Torvalds' : user1
}

const title = "Meet our Team"
const slogan = "The best team in the world!!"
const initialMembers = [
    {id: 1, name: "Joseph Mbugua", role:"Technical Mentor", avatar: user1},
    {id: 2, name: "Jane Doe" , role:"Accountant", avatar: user2},
    {id: 3, name: "Alan Turing", role:"CEO", avatar: user3}
  ]


function App(){
  // being App is the parent/root component then I will load my data 
  // i.e. data should be fetched on the parent component 
  // data lives at the top of the tree ("single source of truth i.e reduces data accessibility by restricting 
  // multiple data fetches in different component")
  // data once fetched can be shared to other components 
  // state for app to remember members in my team 
  // const [teamMembers, setTeamMembers] = useState(initialMembers)
  // function handleAddMember(newMember){
  //   // take the initial members array and add new object to it
  //        setTeamMembers((prev) => [
  //         ...prev,{...newMember, id: Date.now(), avatar: user1}
  //        ])
  // }
  // new states 1. One to store members from fetch call  2. One to keep loading state 3. One to keep error state 
  const [members,setMembers] = useState([])
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState(null)

  // creat a new state for favorites for persistency using local storage 
  const [favorites, setFavorites] = useState(() => {
    try{
       // first look at local storage if items exist use those else initialize as an empty array
       return JSON.parse(localStorage.getItem('ls_favorites') || '[]')
    }catch{
      return []
    }
  })

  useEffect(() =>{
      // mimicing fetch side effect 
      // keep track of the cancelled state 
      let cancelled = false
      async function loadMembers(){
          try {
               setLoading(true);
               const data  = await fetchMembers()
               if (cancelled) return;
               // attach my avatars based on names of members 
               // added to state members 
               setMembers(data.map((member) => ({...member, avatar: imageMap[member.name] || user1})))

          }catch(err){
             if(!cancelled) setError(err.message)
          } finally{
              if(!cancelled) setLoading(false)
          }
      }
      loadMembers()
      //clean up function 
      return () => {cancelled = true;}

  }, [])

  useEffect(() => {
        // save the new favorite to localstorage 
        localStorage.setItem('ls_favorites', JSON.stringify(favorites))
  },[favorites])

    async function handleAddMember(newMember){
      const new_member = await createMember(newMember)   
      setMembers((prev) => [...prev, {...new_member, avatar: user1}])   
  }

  function toogleFavorite(id){
    setFavorites((prev) => prev.includes(id) ? prev.filter((f) => f !== id ) : [...prev, id])
  }


  return(
    // nest other component inside this jsx return 
    // rule nest return inside a container (react fragments)<> </> or div/sematics 
    // className is an attribute for element selection for css styling 
    <div className="app">
          {/* place components in the order of appearance */}
          {/* to call a component use the component name inside the container <ComponentName/> */}
          {/* share of info from to parent to child is called prop drilling  */}
          {/* a prop is more of an attribute for a component */}
          <Header title={title} subtitle={slogan}/> 
          <TeamForm onAddMember={handleAddMember}/>
          {/* loading and error states */}
           {loading && <p> Loading team members....... </p>}
           {error && <p>{error}</p> }
          {/* showcase teamlist only when loading state is done and no errors  */}
          {!loading && !error &&(
            <TeamList
               members = {members}
               favorites = {favorites}
               onToggleFavorite= {toogleFavorite}
            />
          )}
          {/* <CounterComponent/> */}
          <Footer year={2026}/>
          {/* <AnotherComponent/> */}
    </div>
  )


}


export default App