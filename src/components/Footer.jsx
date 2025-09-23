import React from 'react';

function Footer() {
  return (
    <footer className="bg-dark-blue text-white text-center py-1 mt-5">
      {/* <img id='ucc-png-logo' src='ucc-logo.png'></img> */}
      <a className="ucc-png-logo" href='https://www.ucc.ie/en/societies/allsocieties/'><img className="ucc-png-logo" src='ucc_soc_logo.png'></img></a>
      <a  href='https://www.instagram.com/uccrocketrysociety?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=='><img className="social-logo" src='inst.png'></img></a>
      <a  href='https://www.linkedin.com/company/ucc-rocket-propulsion-team'><img className="social-logo" src='linkedin.png'></img></a>
      <p>Contact: rocketry@uccsocieties.ie</p>
      <p>© 2025 UCC REP. All rights reserved.</p>
      <p>Made with ❤️ in UCC</p>
    </footer>
  );
}

export default Footer;
