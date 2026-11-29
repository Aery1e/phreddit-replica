import React, { useState, useEffect } from "react";
import Header from "./header.js";
import Content from "./content.js";
import Sidebar from "./sidebar.js";
import SearchPage from "./search/search-page.js";

export default function Phreddit({
  userData,
  isLoggedIn,
  onLogout,
  onPageChange,
}) {
  // State for the current page, selected post, and selected community
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [selectedCommunityId, setSelectedCommunityId] = useState(null);
  const [parentCommentId, setParentCommentId] = useState(null);
  const [searchResults, setSearchResults] = useState([]);

  const [refreshKey, setRefreshKey] = useState(0);

  // Function to handle page changes
  const handlePageChange = (
    pageName,
    additionalData = null,
    communityId = null,
    commentId = null
  ) => {
    setCurrentPage(pageName);

    if (pageName === "searchPage") {
      setSelectedPostId(additionalData);
    } else if (
      pageName !== "postPage" &&
      pageName !== "editPost" &&
      pageName !== "createComment"
    ) {
      setSelectedPostId(null);
    } else if (pageName === "postPage" || pageName === "editPost") {
      setSelectedPostId(additionalData);
    }

    if (pageName === "home") {
      setSelectedCommunityId(null);
    } else if (pageName === "editCommunity") {
      setSelectedCommunityId(additionalData);
    } else if (pageName === "community" && communityId) {
      setSelectedCommunityId(communityId);
    }

    if (pageName === "editComment") {
      setParentCommentId(additionalData);
    } else if (commentId !== undefined && commentId !== null) {
      setParentCommentId(commentId);
    } else if (pageName !== "createComment") {
      setParentCommentId(null);
    }

    if (
      pageName === "home" ||
      pageName === "community" ||
      pageName === "postPage" ||
      pageName === "profile" ||
      pageName === "searchPage"
    ) {
      setRefreshKey((prevKey) => prevKey + 1);
    }

    if (
      additionalData &&
      (pageName === "editCommunity" ||
        pageName === "editPost" ||
        pageName === "editComment" ||
        pageName === "postPage")
    ) {
      onPageChange(pageName, additionalData);
    } else {
      onPageChange(pageName);
    }
  };

  useEffect(() => {
    if (!isLoggedIn && currentPage === "createPost") {
      setCurrentPage("home");
    }
  }, [isLoggedIn, currentPage]);

  return (
    <div>
      <Header
        onPageChange={onPageChange}
        handlePageChange={handlePageChange}
        currentPage={currentPage}
        setSearchResults={setSearchResults}
        userData={userData}
        isLoggedIn={isLoggedIn}
        onLogout={onLogout}
        onAuthPage={() => onPageChange("welcome")}
      />
      <div id="container" className="container">
        <Sidebar
          onPageChange={handlePageChange}
          currentPage={currentPage}
          selectedCommunityId={selectedCommunityId}
          key={`sidebar-${refreshKey}`}
          isLoggedIn={isLoggedIn}
          userData={userData}
        />
        {currentPage === "searchPage" ? (
          <SearchPage
            onPageChange={handlePageChange}
            searchResults={searchResults}
            isLoggedIn={isLoggedIn}
            userData={userData}
            key={`search-${searchResults.length}`}
            additionalData={selectedPostId} // selectedPostId is being used to store the search query
          />
        ) : (
          <Content
            currentPage={currentPage}
            onPageChange={handlePageChange}
            selectedPostId={selectedPostId}
            selectedCommunityId={selectedCommunityId}
            parentCommentId={parentCommentId}
            key={`content-${refreshKey}`}
            isLoggedIn={isLoggedIn}
            userData={userData}
          />
        )}
      </div>
    </div>
  );
}
