export enum UserMessages {
  USER_CREATED = 'کاربر با موفقیت ایجاد شد.',
  USER_FOUND = 'اطلاعات کاربر با موفقیت دریافت شد.',
  USER_UPDATED = 'اطلاعات کاربر با موفقیت ویرایش شد.',
  USER_NOT_FOUND = 'کاربر موردنظر یافت نشد.',
  USER_EMAIL_ALREADY_EXISTS = 'این ایمیل قبلاً ثبت شده است.',
}

export enum creatorProfileMessages {
  CREATOR_PROFILE_CREATED = 'پروفایل تولیدکننده محتوا با موفقیت ایجاد شد.',
  CREATOR_PROFILE_FOUND = 'پروفایل تولیدکننده محتوا با موفقیت دریافت شد.',
  CREATOR_PROFILE_UPDATED = 'پروفایل تولیدکننده محتوا با موفقیت ویرایش شد.',
  CREATOR_PROFILE_DELETED = 'پروفایل تولیدکننده محتوا با موفقیت حذف شد.',
  CREATOR_PROFILE_NOT_FOUND = 'پروفایل تولیدکننده محتوا یافت نشد.',
  CREATOR_PROFILE_ALREADY_EXISTS = 'برای این کاربر قبلاً پروفایل ایجاد شده است.',
}

export enum AuthMessages {
  REGISTER_SUCCESS = 'ثبت‌نام با موفقیت انجام شد.',
  LOGIN_SUCCESS = 'با موفقیت وارد شدید.',
  INVALID_CREDENTIALS = 'ایمیل یا رمز عبور اشتباه است.',
  EMAIL_ALREADY_EXISTS = 'این ایمیل قبلاً ثبت شده است.',
  UNAUTHORIZED = 'برای دسترسی به این بخش ابتدا وارد شوید.',
}
