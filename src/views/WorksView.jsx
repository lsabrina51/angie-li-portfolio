import { useParams } from "react-router";
import galleries from "../assets/albums_key.json";
import AlbumCover from "../components/AlbumCover";
import InfoBanner from "../components/InfoBanner";
import NavBar from "../components/NavBar";


function WorksView() {

    let worksId = useParams().worksId ?? ""; // values can be
    // array to let us know which albums should be listed 
    // map each album to album cover. pass in worksId
    let albumList = galleries[worksId] ?? []
    console.log(worksId)
    console.log(albumList)
    
    return (
        <div class = "works-view=container">
            <NavBar/>
            <InfoBanner/>

            <div class= "albums-container">
                {
                    albumList.map(album =>
                        <AlbumCover key={album.albumId} albumId={album.albumId} albumTitle={album.title}/>
                    )
                }
            </div>
            
        </div>
    
    )
}

export default WorksView
