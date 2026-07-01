const ImageCard = ({ image }) => {
  const tags = image.tags.split(",");
  //문자열에서 분리된 배열

  return (
    <div className="max-w-sm mx-auto rounded-2xl overflow-hidden shadow-lg transition hover:shadow-2xl">
      <img
        src={image.largeImageURL}
        alt=""
        className="w-full h-65 object-cover "
      />
      <div className="px-6 py-4">
        <div className="font-bold text-black-50 text-xl mb-2">
          Photo by {image.user}
        </div>
        <ul className="text-gray-500">
          <li>
            <strong>Views: </strong> {image.views}
          </li>
          <li>
            <strong>Downloads: </strong> {image.downloads}
          </li>
          <li>
            <strong>Likes: </strong> {image.likes}
          </li>
        </ul>
      </div>

      <div className="flex flex-wrap gap-y-4 px-6 py-4">
        {tags.map((tag, idx) => {
          <span
            key={idx}
            className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-500 mr-2"
          >
            {tags}
          </span>;
        })}
      </div>
    </div>
  );
};

export default ImageCard;
