import './App.css'
import Section1 from './componants/Section-1/Section1'

function App() {
  const user = [
    {
      tag: "UI Developer",
      img: "https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDZ8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
      bgcolor: "red"
    }, {
      tag: " Graphic Designer",
      img: "https://images.unsplash.com/photo-1507537417841-81e85feb9bd2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzl8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
      bgcolor: "green"
    }, {
      tag: "Data Scientist",
      img: "https://plus.unsplash.com/premium_photo-1678453147620-d4866d7562e8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDczfHx3b3JraW5nfGVufDB8fDB8fHww",
      bgcolor: "orange"
    }, {
      tag: " Smiling Person",
      img: "https://plus.unsplash.com/premium_photo-1669627111607-fd97efe8866c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTc1fHx3b3JraW5nfGVufDB8fDB8fHww",
      bgcolor: "indigo"
    }]
  return (
    <>
      <Section1 user={user} />
    </>
  )
}

export default App