export class UserDTO {
  constructor(user) {
    this.id = user._id;
    this.name = user.name;
    this.email = user.email;
    this.avatar = user.avatar;
    this.status = user.status;
    this.bio = user.bio;
    this.createdAt = user.createdAt;
  }

  static fromEntity(user) {
    return user ? new UserDTO(user) : null;
  }

  static fromList(users) {
    return users.map(user => new UserDTO(user));
  }
}
