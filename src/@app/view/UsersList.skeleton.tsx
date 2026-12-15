import { Component } from '@config/solidjs';
import { SkeletonUser } from './User.skeleton';

export const SkeletonUsersList: Component = () => {
  const styles = `
        .wrapper {
            margin: 0px;
            padding: 0px;
            width: 100%;
            height: auto;
            display: block;
        }
   `;

  return (
    <>
      <style>{styles}</style>
      <div class='wrapper'>
        <SkeletonUser />
        <SkeletonUser />
        <SkeletonUser />
        <SkeletonUser />
      </div>
    </>
  );
};
