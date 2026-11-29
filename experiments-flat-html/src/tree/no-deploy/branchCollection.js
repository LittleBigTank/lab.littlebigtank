BranchCollection = function() {
  this.branches = [];
}

BranchCollection.prototype = {
  next: function() {
    for (var b in this.branches) {
      if (this.branches[b] != null)
        this.branches[b].next();
    }
  },
	
  add: function(branch) {
    this.branches.push(branch);
    branch.collection = this;
  },
	
  remove: function(branch) {
    for (var b in this.branches) {
      if (this.branches[b] === branch)
        this.branches.splice(b, 1);
    }
  }
}