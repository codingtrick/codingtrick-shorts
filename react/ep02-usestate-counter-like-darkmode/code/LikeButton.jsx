import { useState } from 'react';

function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      onClick={() => setLiked(!liked)}
      style={{ color: liked ? 'red' : 'gray' }}
    >
      {liked ? '♥ Liked' : '♡ Like'}
    </button>
  );
}

export default LikeButton;
