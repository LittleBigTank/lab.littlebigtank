// styles
import './credits.scss';

// images
import DolbyLogo from './dolby.svg?react';
import MiramaxLogo from './miramax.svg?react';
import RRatedLogo from './r-rated.svg?react';

const Credits = () => {
  return (
    <div className="credits">
      <p>
        <span className="chunk">
          <span className="large">Miramax Films</span> presents in association with{' '}
          <span className="large">Independent Pictures</span> an <span className="large">Alfred Shay</span> production
        </span>
      </p>
      <p>
        <span className="line">
          <span className="chunk">
            A <span className="large">Doug Liman</span> film
          </span>
          <span className="large chunk">"Swingers"</span> <span className="large chunk">Jon Favreau</span>
          <span className="large chunk">Vince Vaughn</span> <span className="large chunk">Ron Livingston</span>
          <span className="large chunk">Patrick van Horn</span>
        </span>

        <span className="line">
          <span className="chunk">
            <span className="large">Alex Desert</span> and <span className="large">Heather Graham</span>
          </span>
          <span className="person chunk">
            <span className="double-line">
              <span>production</span>
              <span>designer</span>
            </span>
            <span className="large">Brad Halvorson</span>
          </span>
          <span className="person chunk">
            <span className="double-line">
              <span>music</span>
              <span>supervision</span>
            </span>
            <span className="large">Julianne Kelley</span>
          </span>
          <span className="person chunk">
            <span className="double-line">
              <span>Composer</span>
            </span>
            <span className="large">Justin Reinhardt</span>
          </span>
          <span className="person chunk">
            <span className="double-line">
              <span>associate</span>
              <span>producer</span>
            </span>
            <span className="large">Bradford L. Schlei</span>
          </span>
        </span>

        <span className="line">
          <span className="person chunk">
            <span className="double-line">
              <span>costume</span>
              <span>designer</span>
            </span>
            <span className="large">Genevieve Tyrrell</span>
          </span>

          <span className="person chunk">
            <span className="double-line">
              <span>edited</span>
              <span>by</span>
            </span>
            <span className="large">Stephen Mirrione</span>
          </span>

          <span className="person chunk">
            <span className="double-line">
              <span>executive</span>
              <span>producer</span>
            </span>
            <span className="large">Cary Woods</span>
          </span>

          <span className="person chunk">
            <span className="double-line">
              <span>written and</span>
              <span>co-produced by</span>
            </span>
            <span className="large">Jon Favreau</span>
          </span>

          <span className="person chunk">
            <span className="double-line">
              <span>line</span>
              <span>producer</span>
            </span>
            <span className="large">Nicole Shay LaLoggia</span>
          </span>

          <span className="person chunk">
            <span className="double-line">
              <span>produced</span>
              <span>by</span>
            </span>
            <span className="large">Victor Simpkins</span>
          </span>

          <span className="person chunk">
            <span className="double-line">
              <span>directed and</span>
              <span>photographed by</span>
            </span>
            <span className="large">Doug Liman</span>
          </span>
        </span>
      </p>

      <p className="with-images">
        <span className="large chunk">Soundtrack available on Miramax/Hollywood Records</span>
        <span className="logos">
          <RRatedLogo className="icon rating chunk" aria-label="R-Rated" />
          <DolbyLogo className="icon chunk" aria-label="Dolby" />
          <MiramaxLogo className="icon miramax" aria-label="Miramax" />
        </span>
      </p>
    </div>
  );
};

export default Credits;
