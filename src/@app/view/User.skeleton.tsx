import { Component } from '@config/solidjs';

export const SkeletonUser: Component = () => {
  const styles = `
        .wrapper-cell {
            background: #fff;
            display: block;
            position: relative;
            padding: 10px;
            border-bottom: 1px solid #e1e1e1;
        }
        .wrapper-cell:last-child {
            margin-bottom: 0px;
            border-bottom: 0;
        }
        .wrapper-cell .image {
            height: 60px;
            width: 60px;
            display: inline-block;
            border-radius: 100%;
        }
        .wrapper-cell .text {
            margin-left: 12px;
            width: calc(100% - 80px);
            display: inline-block;
        }
        .wrapper-cell .text .text-line {
            height: 10px;
            width: 100%;
            margin: 4px 0;
        }
        .wrapper-cell .text .text-line.only-name {
            max-width: 148px;
            height: 16px;
            width: 42%;
        }

        .wrapper-cell .text-line,.wrapper-cell .image {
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
      <div class='wrapper-cell'>
        <div class='image' />
        <div class='text'>
          <div class='text-line only-name'> </div>
          <div class='text-line' />
        </div>
      </div>
    </>
  );
};
