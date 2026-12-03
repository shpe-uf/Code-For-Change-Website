import React from "react";
import {Grid, GridRow, GridColumn, Image} from 'semantic-ui-react';
import PureButtons from "./media/PureButtons.png";

import "./sponsors.css";


function Sponsors(){
   
    return(
        <>
        <div className="sponsors-container">
            <h1 className="sponsor-title">Thank you to our sponsors! </h1>
            { <Grid columns={3} centered>
                <GridRow centered>
                    <GridColumn>
                    <a href="https://mlh.link/purebuttons" target="_blank" rel="noopener noreferrer">
                    <Image class="ui centered medium image" src={PureButtons} alt="PureButtons logo"/> </a>
                    </GridColumn>
                </GridRow>
            </Grid>}
            <a  class="ui orange button" href="mailto:code4change.shpeuf@gmail.com">Sponsor us!</a>
            
        </div>
        <div>
            <br/>
        </div>
        </>
        
    )
}

export default Sponsors