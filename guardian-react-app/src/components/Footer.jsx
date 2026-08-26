import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/LOGO.png";

export default function Footer() {
  return (
    <div className="framer-u3v3it-container">
      <div className="ssr-variant hidden-lr3eb8 hidden-162mg2v">
        <div
          className="framer-v4orI framer-SlerT framer-ptfU5 framer-lg9o70 framer-v-lg9o70"
          data-border="true"
          data-framer-name="Desktop"
          style={{
            "--border-bottom-width": `0px`,
            "--border-color": `var(--token-d559605d-d2a3-4776-a2c1-0436ceda3b18, rgba(255, 255, 255, 0.15))`,
            "--border-left-width": `0px`,
            "--border-right-width": `0px`,
            "--border-style": `solid`,
            "--border-top-width": `1px`,
            width: `100%`,
            opacity: `1`,
          }}
        >
          <div
            className="framer-68g5t4"
            style={{
              opacity: `1`,
            }}
          >
            <div
              className="framer-13dt0ei"
              style={{
                opacity: `1`,
              }}
            >
              <div
                className="framer-1f7eugz"
                style={{
                  opacity: `1`,
                }}
              >
                <div
                  className="framer-1axq2fi"
                  style={{
                    opacity: `1`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-start",
                      width: "auto",
                      minWidth: "fit-content",
                      overflow: "visible",
                      paddingLeft: "40px", // Align with left edge
                      paddingTop: "20px"
                    }}
                  >
                    {/*$*/}
                    <a
                      href="/"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "15px",
                        opacity: `1`,
                        textDecoration: "none"
                      }}
                    >
                      <img 
                        src={Logo} 
                        alt="Guardian Bot - Discord anti-spam and security bot logo" 
                        style={{ 
                          width: "60px", 
                          height: "60px", 
                          objectFit: "contain",
                          display: "block"
                        }} 
                      />
                      <span
                        style={{
                          color: "white",
                          fontSize: "26px",
                          fontWeight: "900",
                          letterSpacing: "1.5px",
                          fontFamily: "'Inter', sans-serif",
                          textTransform: "uppercase",
                          lineHeight: "1",
                          display: "inline-block",
                          transform: "translateY(2px)" // Shift down to align with logo center
                        }}
                      >
                        Guardian
                      </span>
                    </a>
                    {/*/$*/}
                  </div>
                </div>

              </div>
              <div
                className="framer-co6105"
                style={{
                  opacity: `1`,
                  paddingLeft: "45px", // Align social icons with logo
                  marginTop: "10px"
                }}
              >
                {/*$*/}
                <a
                  className="framer-qx87jz framer-nyqsnr"
                  data-framer-name="X"
                  href="https://x.com/guardianbot_dc"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    opacity: `0.5`,
                  }}
                >
                  <div
                    data-framer-component-type="SVG"
                    data-framer-name="graphic"
                    radius="[object Object]"
                    parentsize={0}
                    _constraints="[object Object]"
                    rotation={0}
                    shadows
                    className="framer-1kf1vvj"
                    aria-hidden="true"
                    style={{
                      imageRendering: `pixelated`,
                      flexShrink: `0`,
                      backgroundSize: `100% 100%`,
                      backgroundImage: `url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 xmlns:xlink=%22http://www.w3.org/1999/xlink%22 viewBox=%220 0 24 24%22><path d=%22M 16.641 5 L 19.095 5 L 13.735 10.93 L 20.041 19 L 15.103 19 L 11.236 14.106 L 6.811 19 L 4.356 19 L 10.09 12.657 L 4.041 5 L 9.103 5 L 12.599 9.474 Z%22 fill=%22rgb(255, 255, 255)%22></path></svg>')`,
                      opacity: `1`,
                    }}
                  />
                </a>
                {/*/$*/}
                {/*$*/}
                <a
                  className="framer-1ld69fm framer-nyqsnr"
                  data-framer-name="Instagram"
                  href="https://www.instagram.com/daswebsolutions/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    opacity: `0.5`,
                  }}
                >
                  <div
                    data-framer-component-type="SVG"
                    data-framer-name="Instagram"
                    radius="[object Object]"
                    parentsize={0}
                    _constraints="[object Object]"
                    rotation={0}
                    shadows
                    className="framer-1orp4ym"
                    aria-hidden="true"
                    style={{
                      imageRendering: `pixelated`,
                      flexShrink: `0`,
                      backgroundSize: `100% 100%`,
                      backgroundImage: `url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 xmlns:xlink=%22http://www.w3.org/1999/xlink%22 viewBox=%220 0 24 24%22><path d=%22M 4 8.667 C 4 6.089 6.089 4 8.667 4 L 15.333 4 C 17.911 4 20 6.089 20 8.667 L 20 15.333 C 20 17.911 17.911 20 15.333 20 L 8.667 20 C 6.089 20 4 17.911 4 15.333 Z M 15.333 7.333 C 15.322 7.817 15.574 8.268 15.991 8.513 C 16.408 8.758 16.924 8.758 17.341 8.513 C 17.758 8.269 18.01 7.817 17.999 7.334 C 17.983 6.609 17.391 6.03 16.667 6.03 C 15.942 6.03 15.35 6.609 15.333 7.333 Z M 8.667 12 C 8.667 13.841 10.16 15.334 12.001 15.333 C 13.842 15.333 15.334 13.84 15.334 11.999 C 15.334 10.158 13.841 8.666 12 8.666 C 10.159 8.666 8.666 10.159 8.667 12 Z%22 fill=%22rgb(255, 255, 255)%22></path></svg>')`,
                      opacity: `1`,
                    }}
                  />
                </a>
                {/*/$*/}
                {/*$*/}
                <a
                  className="framer-b0rly framer-nyqsnr"
                  data-framer-name="YouTube"
                  href="https://www.youtube.com/@daswebsolutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    opacity: `0.5`,
                  }}
                >
                  <div
                    data-framer-component-type="SVG"
                    data-framer-name="Youtube"
                    radius="[object Object]"
                    parentsize={0}
                    _constraints="[object Object]"
                    rotation={0}
                    shadows
                    className="framer-2bwtrl"
                    aria-hidden="true"
                    style={{
                      imageRendering: `pixelated`,
                      flexShrink: `0`,
                      backgroundSize: `100% 100%`,
                      backgroundImage: `url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 xmlns:xlink=%22http://www.w3.org/1999/xlink%22 viewBox=%220 0 24 24%22><path d=%22M 23 12 C 23 12 23 15.487 22.54 17.158 C 22.285 18.082 21.544 18.804 20.595 19.052 C 18.88 19.5 12 19.5 12 19.5 C 12 19.5 5.12 19.5 3.405 19.052 C 2.456 18.803 1.715 18.082 1.46 17.158 C 1 15.487 1 12 1 12 C 1 12 1 8.513 1.46 6.842 C 1.715 5.918 2.456 5.197 3.405 4.948 C 5.12 4.5 12 4.5 12 4.5 C 12 4.5 18.88 4.5 20.595 4.948 C 21.544 5.197 22.285 5.918 22.54 6.842 C 22.998 8.513 23 12 23 12 Z M 9.798 14.359 C 9.798 14.742 10.21 14.983 10.543 14.795 L 14.738 12.436 C 15.078 12.245 15.078 11.756 14.738 11.564 L 10.543 9.205 C 10.21 9.018 9.798 9.259 9.798 9.641 Z%22 fill=%22rgb(255, 255, 255)%22></path></svg>')`,
                      opacity: `1`,
                    }}
                  />
                </a>
                {/*/$*/}
              </div>
            </div>
            <div
              className="framer-kfd6as"
              style={{
                opacity: `1`,
                display: "flex",
                gap: "80px", // Space between columns
                paddingTop: "20px"
              }}
            >
              {/* Resources Column */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "15px",
                  minWidth: "150px",
                  alignItems: "flex-start" // Ensure all children align left
                }}
              >
                <div
                  style={{
                    color: "white",
                    fontWeight: "bold",
                    marginBottom: "10px",
                    width: "100%",
                    textAlign: "left"
                  }}
                >
                  <h6 
                    className="framer-text framer-styles-preset-g7h3f1"
                    style={{ textAlign: "left", margin: 0 }}
                  >
                    Resources
                  </h6>
                </div>
                <a href="#features" style={{ textDecoration: 'none', opacity: 0.6, width: "100%", textAlign: "left" }}>
                  <p className="framer-text framer-styles-preset-bb6fwu" style={{ margin: 0 }}>Features</p>
                </a>
                <a href="#commands" style={{ textDecoration: 'none', opacity: 0.6, width: "100%", textAlign: "left" }}>
                  <p className="framer-text framer-styles-preset-bb6fwu" style={{ margin: 0 }}>Commands</p>
                </a>
                <a href="#developers" style={{ textDecoration: 'none', opacity: 0.6, width: "100%", textAlign: "left" }}>
                  <p className="framer-text framer-styles-preset-bb6fwu" style={{ margin: 0 }}>Developers</p>
                </a>
                <a href="#faq" style={{ textDecoration: 'none', opacity: 0.6, width: "100%", textAlign: "left" }}>
                  <p className="framer-text framer-styles-preset-bb6fwu" style={{ margin: 0 }}>FAQ</p>
                </a>
              </div>

              {/* Legal Column */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "15px",
                  minWidth: "150px",
                  alignItems: "flex-start" // Ensure all children align left
                }}
              >
                <div
                  style={{
                    color: "white",
                    fontWeight: "bold",
                    marginBottom: "10px",
                    width: "100%",
                    textAlign: "left"
                  }}
                >
                  <h6 
                    className="framer-text framer-styles-preset-g7h3f1"
                    style={{ textAlign: "left", margin: 0 }}
                  >
                    Legal
                  </h6>
                </div>
                <Link to="/privacy" style={{ textDecoration: 'none', opacity: 0.6, width: "100%", textAlign: "left" }}>
                  <p className="framer-text framer-styles-preset-bb6fwu" style={{ margin: 0 }}>Privacy</p>
                </Link>
                <Link to="/terms" style={{ textDecoration: 'none', opacity: 0.6, width: "100%", textAlign: "left" }}>
                  <p className="framer-text framer-styles-preset-bb6fwu" style={{ margin: 0 }}>Terms</p>
                </Link>
                <Link to="/security" style={{ textDecoration: 'none', opacity: 0.6, width: "100%", textAlign: "left" }}>
                  <p className="framer-text framer-styles-preset-bb6fwu" style={{ margin: 0 }}>Security</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
