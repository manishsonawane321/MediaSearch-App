import React from 'react'
import { useSelector } from 'react-redux'
import CollectionCard from '../Components/CollectionCard'

const CollectionPage = () => {
  const collection = useSelector(state => state.collection.items)
  return (
    <div className="flex justify-start w-full flex-wrap gap-3.5 overflow-auto px-10 py-6">
      {collection.map((item,idx)=>{
        return <div key={idx}>
          <CollectionCard item={item}/>
        </div>
      })}
    </div>
  )
}

export default CollectionPage