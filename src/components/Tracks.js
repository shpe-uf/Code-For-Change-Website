import React from "react";
import { useState } from "react";


// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "./Tracks.css"

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar } from 'swiper/modules';



import TrackModal from "./TrackModal";
import EducationCat from "./media/track_cats/books_track_cat_white_full.gif";
import HealthCat from "./media/track_cats/nurse_track_cat_white_full.gif";
import EnvironmentCat from "./media/track_cats/plant_track_cat_white_full.gif";
import CommunityCat from "./media/track_cats/pajama_track_cat_white_full.gif";

function Tracks(){
    const tracks = [
        {
            title: "Community",
            description: "This year, we're partnering with Operation Catnip to support their mission of rescuing and rehoming cats in need."
            
        },
        {
            title: "Education",
            description: "The Education track is for projects that focus on improving the educational experience for students, teachers, and educational institutions. This can include creating new learning tools, platforms, or resources that enhance the way people learn and teach."

        },
        {
            title: "Health",
            description: "the Health track is for projects that focus on improving healthcare and wellness. This can include creating new tools, platforms, or resources that enhance the way people access healthcare, manage their health, or improve their overall well-being."
            
        },
        {
            title: "Environment",
            description: "The Environment track is for projects that focus on improving the environment and sustainability. This can include creating new tools, platforms, or resources that enhance the way people interact with the environment, reduce their carbon footprint, or promote sustainable practices."
            
        }
    ]

    const [open, setOpen] = useState(false);
    const [selectedtrack, setSelectedtrack] = useState({ title: '', description: '' });
  
    const handleOpen = (track) => {
      setSelectedtrack(tracks[track]);
      setOpen(true);
    };
  
    const handleClose = () => {
      setOpen(false);
    };


    return(

        
        <div className="tracks">
            <h2 className="c4c-title">
                    TRACKS
             </h2>
             <h3 className="c4c-subtitle">
                    The winning team of each category will receive a money prize!
                </h3>
                <Swiper
                modules={[Navigation, Pagination, Scrollbar]}
                spaceBetween={50}
                slidesPerView={3}
                pagination={{ clickable: true }}
                scrollbar={{ draggable: true }}
                navigation={true}
                
                >
                <SwiperSlide>
                    <div class="ui fluid link card" onClick={() => handleOpen(0)}>
                    <div class="image">
                        <img src={CommunityCat} alt="Community Cat GIF"/>
                    </div>
                    <div class="content">
                        <a class="header">Most Innovative: <br></br> Community</a>
                    </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div class="ui fluid link card" onClick={() => handleOpen(1)}>
                    <div class="image">
                        <img src={EducationCat} alt="Education Cat GIF"/>
                    </div>
                    <div class="content">
                        <a class="header">Most Innovative: <br></br> Education</a>
                    </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                <div class="ui fluid link card" onClick={() => handleOpen(2)}>
                    <div class="image">
                        <img src={HealthCat} alt="Health Cat GIF"/>
                    </div>
                    <div class="content">
                        <a class="header">Most Innovative: <br></br> Health</a>
                    </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div class="ui fluid link card" onClick={() => handleOpen(3)}>
                    <div class="image">
                        <img src={EnvironmentCat} alt="Environment Cat GIF"/>    
                    </div>
                    <div class="content">
                        <a class="header">Most Innovative: <br></br> Environment</a>
                    </div>
                    </div>
                </SwiperSlide>
                </Swiper>

                <TrackModal open={open} onClose={handleClose}title={selectedtrack.title} description={selectedtrack.description}/>
                </div>
    );
}

export default Tracks;