function drawTree() {
  var width = $("#canvas").width();

  // inital roots
  var n = Math.ceil(2 + (Math.random()*3));
  var initialRadius = width/Math.ceil(40 + (Math.random()*20));
  branches = new BranchCollection();
  for (var i=0 ; i<n ; i++) {
    var branch = new Branch($("#canvas")[0]);
    branch.x = width/2 - initialRadius + i*initialRadius*2/n;
    branch.radius = initialRadius;
    branches.add(branch);
  }
  
  // loop branches
  var interval = setInterval(function() {
    branches.next();
    if (branches.branches.length == 0) {
      clearInterval(interval);
    }
  }, 5);
}