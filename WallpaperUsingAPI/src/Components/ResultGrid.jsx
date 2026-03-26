import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos, fetchVideos, fetchGifs } from "../api/mediaApp";
import {setLoading,setResults,setError,} from "../redux/features/searchSlice";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const dispatch = useDispatch();

  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search,
  );

  useEffect(
    function () {
      if (!query) return
      const getData = async () => {
        try {
          dispatch(setLoading())
          let data = [];
          if (activeTab == "photos") {
            let response = await fetchPhotos(query);
            data = response.results.map((item) => ({
              id: item.id,
              type: "photo",
              title: item.alt_description,
              thumbnail: item.urls.small,
              src: item.urls.full,
            }));
          }
          if (activeTab == "videos") {
            let response = await fetchVideos(query);
            data = response.videos.map((item) => ({
              id: item.id,
              type: "video",
              title: item.user.name || "video",
              thumbnail: item.image,
              src: item.video_files[0].link,
            }));
          }
          if (activeTab == "gif") {
            let response = await fetchGifs(query);
            data = response.data.map((item) => ({
              id: item.id,
              type: "gif",
              title: item.title,
              thumbnail: item.images.fixed_width_small.url,
              src: item.images.original.url,
            }));
          }
          dispatch(setResults(data));
        } catch (err) {
          dispatch(setError(err.message));
        }
      }

      getData();
    },
    [query, activeTab, dispatch],
  )

  if (error) return <h1>Error</h1>;
  if (loading) return <h1>Loading...</h1>;

  return (
    <div className="flex justify-between w-full flex-wrap gap-3.5 overflow-auto px-10">
      {results.map((item, idx) => {
        return <div key={idx}>
          <ResultCard item={item}/>
          
        </div>;
      })}
      
    </div>
  );
};

export default ResultGrid;
