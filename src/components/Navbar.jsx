import { Stack } from "@mui/material"
import { Link } from "react-router-dom"

import { logo } from "../utils/constants"
import SearchB from "./SearchB"



const Navbar = () => (
<Stack 
  direction="row" 
  alignItems="center" 
  p={2} 
  sx={{ position: 'sticky', background: "#000", top: 0, justifyContent: 'space-between'}}
  >
<Link to="/youtube_clone" style={{display: 'flex', alignItems: 'center'}}>
  <img src={logo} alt="logo" height={45} />
</Link>
<SearchB/>
</Stack>
)

export default Navbar
