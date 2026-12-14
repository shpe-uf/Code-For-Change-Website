import React from "react";
import { Grid, GridColumn, Image } from 'semantic-ui-react';
import PureButtons from "./media/PureButtons.png";

import "./sponsors.css";

const sponsorsList = [
  {
    name: "PureButtons",
    logo: PureButtons,
    url: "https://mlh.link/purebuttons",
  },
];

function Sponsors() {
  return (
    <>
      <div className="sponsors-container">
        <h1 className="sponsor-title">Thank you to our sponsors!</h1>
        
        <Grid columns={3} stackable centered className="sponsors-grid">
          {sponsorsList.map((sponsor, index) => (
            <GridColumn key={sponsor.name} className="sponsor-column">
              <a
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sponsor-bubble"
                style={{ animationDelay: `${index * 0.4}s` }}
              >
                <Image
                  src={sponsor.logo}
                  alt={`${sponsor.name} logo`}
                  className="sponsor-logo"
                />
              </a>
            </GridColumn>
          ))}
        </Grid>

        <a className="ui orange button" href="mailto:code4change.shpeuf@gmail.com">
          Sponsor us!
        </a>
      </div>
      <div>
        <br />
      </div>
    </>
  );
}

export default Sponsors;
