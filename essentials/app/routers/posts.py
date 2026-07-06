from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.database import get_db
from app.models import Post, User
from app.schemas import PostCreate, PostPublic
from app.security import get_current_user

router = APIRouter(prefix="/api/posts", tags=["posts"])


@router.get("", response_model=list[PostPublic])
def list_posts(db: Session = Depends(get_db)):
    statement = (
        select(Post)
        .options(joinedload(Post.author))
        .order_by(Post.created_at.desc(), Post.id.desc())
    )
    return db.scalars(statement).all()


@router.post("", response_model=PostPublic, status_code=status.HTTP_201_CREATED)
def create_post(
    payload: PostCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    post = Post(
        title=payload.title,
        content=payload.content,
        user_id=current_user.id,
    )
    db.add(post)
    db.commit()
    db.refresh(post)
    return db.scalar(
        select(Post).options(joinedload(Post.author)).where(Post.id == post.id)
    )


@router.get("/{post_id}", response_model=PostPublic)
def get_post(post_id: int, db: Session = Depends(get_db)):
    post = db.scalar(
        select(Post).options(joinedload(Post.author)).where(Post.id == post_id)
    )
    if post is None:
        raise HTTPException(status_code=404, detail="Post not found")
    return post
