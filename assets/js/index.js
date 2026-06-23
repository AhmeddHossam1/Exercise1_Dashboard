function deleteProduct() {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  });
};


function editProduct(){
Swal.fire({
  title: "edit product",
  html: `
  <div class="form-container" style="display: block;">
  
        <div class="container" style="display:flex; width:100%;" >
        <label for="title" style="width:20%; margin-top:25px;">Title</label>
          <input id="title" class="swal2-input" style="width:80%; height:40px;" placeholder="Title">
          </div>

          <div class="container" style="display:flex; width:100%;" >
          <label for="price" style="width:20%; margin-top:25px;">Price</label>
            <input id="price" type="number" class="swal2-input" style="width:80%; height:40px;" placeholder="Price">
          </div>
          
          <div class="container" style="display:flex; width:100%;" >
        <label for="quantity" style="width:20%; margin-top:25px;">quantity</label>
          <input id="quantity" type="number" class="swal2-input" style="width:80%; height:40px;" placeholder="Quantity">
          </div>
  </div>
    `,
    confirmButtonText: "Edit"
});
};

function editName(){
  Swal.fire({
    title: "Edit Name",
    html: `
    <div class="form-container" style="display: block;">
    
          <div class="container" style="display:flex; width:100%;" >
          <label for="Name" style="width:20%; margin-top:25px;">Name</label>
            <input id="Name" class="swal2-input" style="width:80%; height:40px;" placeholder="Name">
            </div>
    </div>
      `,
      confirmButtonText: "Edit"
  });
};

function editEmail(){
  Swal.fire({
    title: "Edit Email",
    html: `
    <div class="form-container" style="display: block;">
          <div class="container" style="display:flex; width:100%;" >
          <label for="Email" style="width:20%; margin-top:25px;">Email</label>
            <input id="Email" class="swal2-input" style="width:80%; height:40px;" placeholder="Email">
            </div>
    </div>
      `,
      confirmButtonText: "Edit"
  });
};

function editGender(){
  Swal.fire({
    title: "Edit Gender",
    html: `
    <div class="form-container" style="display: block;">
          <div class="container" style="display:flex; width:100%;" >
          <label for="Gender" style="width:20%; margin-top:25px;">Gender</label>
            <input id="Gender" class="swal2-input" style="width:80%; height:40px;" placeholder="Gender">
            </div>
    </div>
      `,
      confirmButtonText: "Edit"
  });
};

function editPass(){
  Swal.fire({
    title: "Edit Pass",
    html: `
    <div class="form-container" style="display: block;">
          <div class="container" style="display:flex; width:100%;" >
          <label for="Pass" style="width:20%; margin-top:25px;">Pass</label>
            <input id="Pass" class="swal2-input" style="width:80%; height:40px;" placeholder="Pass">
            </div>
    </div>
      `,
      confirmButtonText: "Edit"
  });
};