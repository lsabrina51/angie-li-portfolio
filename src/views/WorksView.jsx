import { useParams } from "react-router";
import galleries from "../assets/albums_key.json";
import AlbumCover from "../components/AlbumCover";
import InfoBanner from "../components/IntroBanner";
import NavBar from "../components/NavBar";


function WorksView() {

    let worksId = useParams().worksId ?? ""; // values can be
    // array to let us know which albums should be listed 
    // map each album to album cover. pass in worksId
    let albumList = galleries[worksId] ?? []
    // console.log(worksId)
    // console.log(albumList)
    
    return (
        <div className="works-view-container">
            <NavBar/>
            <InfoBanner/>

            <div id="albums" className="grid grid-cols-1 md:grid-cols-2">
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
