function searchProduct() {
      const query = document.getElementById('searchInput').value.trim();
      if (query !== '') {
        // Redirect to search.html with query in URL
        window.location.href = `checking.html?query=${encodeURIComponent(query)}`;
      } else {
        alert("Please enter a product name!");
      }
    }