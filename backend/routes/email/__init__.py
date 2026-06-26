from flask import Blueprint

# email_bp = Blueprint("email", __name__, url_prefix="/email")
email_bp = Blueprint("email", __name__)

# Import routes so Flask registers them
from .send import *
from .inbox import *
from .spam import *
from .trash import *
from .delete import *
from .recover import *
