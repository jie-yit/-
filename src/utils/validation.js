export const validateEmail = (email) => {
  const reg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return reg.test(email)
}

export const validatePhone = (phone) => {
  const reg = /^1[3-9]\d{9}$/
  return reg.test(phone)
}

export const validateUsername = (username) => {
  const reg = /^[a-zA-Z0-9_]{3,16}$/
  return reg.test(username)
}

export const validatePassword = (password) => {
  const result = {
    valid: false,
    strength: 0,
    message: ''
  }

  if (password.length < 6) {
    result.message = '密码至少需要6个字符'
    return result
  }

  let strength = 0
  if (password.length >= 8) strength++
  if (/[a-z]/.test(password)) strength++
  if (/[A-Z]/.test(password)) strength++
  if (/[0-9]/.test(password)) strength++
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++

  result.strength = strength
  result.valid = strength >= 2

  if (strength === 1) result.message = '密码强度较弱，请增加复杂度'
  else if (strength === 2) result.message = '密码强度适中'
  else if (strength === 3) result.message = '密码强度良好'
  else if (strength >= 4) result.message = '密码强度很强'

  return result
}

export const validateCaptcha = (captcha) => {
  const reg = /^\d{4,6}$/
  return reg.test(captcha)
}

export const validateIdCard = (idCard) => {
  const reg = /^[1-9]\d{5}(19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/
  return reg.test(idCard)
}

export const validateForm = (form, rules) => {
  const errors = {}
  let isValid = true

  for (const field in rules) {
    const fieldRules = rules[field]
    const value = form[field]

    for (const rule of fieldRules) {
      if (rule.required && (!value || value.toString().trim() === '')) {
        errors[field] = rule.message || `${field}不能为空`
        isValid = false
        break
      }

      if (rule.min && value && value.length < rule.min) {
        errors[field] = rule.message || `${field}至少需要${rule.min}个字符`
        isValid = false
        break
      }

      if (rule.max && value && value.length > rule.max) {
        errors[field] = rule.message || `${field}最多允许${rule.max}个字符`
        isValid = false
        break
      }

      if (rule.pattern && value && !rule.pattern.test(value)) {
        errors[field] = rule.message || `${field}格式不正确`
        isValid = false
        break
      }

      if (rule.validator && value) {
        const result = rule.validator(value)
        if (!result.valid) {
          errors[field] = result.message || `${field}验证失败`
          isValid = false
          break
        }
      }
    }
  }

  return { isValid, errors }
}
