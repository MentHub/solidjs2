import { Component } from '@config/solidjs';

export const SkeletonBasic: Component = () => {
  const styles = `
        .basic-design-loading {
            display: block;
            background: #fff;
            position: relative;
            border-bottom: 1px solid #ddd;
            padding: 12px;
        }
        .basic-design-loading skeletonline {
            margin-left: 5px;
            width: 72%;
            display: inline-block;
            min-width: 240px;
            height: 18px;
        }
        .basic-design-loading.heading {
            background: transparent;
        }
        .basic-design-loading.heading heading{
            width: 136px;
            height: 18px;
            display: inline-block;
        }
        .basic-design-loading skeletonline,.basic-design-loading heading{
          -webkit-animation-duration: 1.25s;
                  animation-duration: 1.25s;
          -webkit-animation-fill-mode: forwards;
                  animation-fill-mode: forwards;
          -webkit-animation-iteration-count: infinite;
                  animation-iteration-count: infinite;
          -webkit-animation-name: placeHolderShimmer;
                  animation-name: placeHolderShimmer;
          -webkit-animation-timing-function: linear;
                  animation-timing-function: linear;
          background: #F6F6F6;
          background: linear-gradient(to right, #F6F6F6 8%, #F0F0F0 18%, #F6F6F6 33%);
          background-size: 800px 104px;
        }  

        @-webkit-keyframes placeHolderShimmer {
            0% {
                background-position: 100% 0;
            }
            100% {
                background-position: -100% 0;
            }
        }

        @keyframes placeHolderShimmer {
            0% {
                background-position: 100% 0;
            }
            100% {
                background-position: -100% 0;
            }
        }
   `;

  return (
    <>
      <style>{styles}</style>
      <div class='basic-design-loading heading'>
        <heading />
      </div>
      <div class='basic-design-loading'>
        <skeletonline />
      </div>
      <div class='basic-design-loading'>
        <skeletonline />
      </div>
      <div class='basic-design-loading'>
        <skeletonline />
      </div>
      <div class='basic-design-loading heading'>
        <heading />
      </div>
      <div class='basic-design-loading'>
        <skeletonline />
      </div>
      <div class='basic-design-loading'>
        <skeletonline />
      </div>
    </>
  );
};
