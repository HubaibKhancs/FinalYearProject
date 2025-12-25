import React from 'react';

function SubCategoryList({ subCategories = [] }) {
  return (
    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {subCategories.map((sub) => (
        <div
          key={sub.id}
          className="p-3 rounded-lg bg-white border border-[#E5E7EB] shadow-sm hover:shadow-md transition-shadow duration-200"
        >
          <h4 className="text-sm font-semibold text-[#333333] mb-2">{sub.title}</h4>
          <div className="flex flex-wrap gap-2">
            {sub.productTypes.map((type) => (
              <span
                key={type}
                className="text-xs px-2 py-1 rounded-full bg-[#F3F4F6] text-[#6B7280] border border-[#E5E7EB]"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default SubCategoryList;

